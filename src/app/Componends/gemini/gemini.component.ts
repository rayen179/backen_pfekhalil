import { Component, inject, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../../Gemini.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from "../../components/header/header.component";
import { FooterComponent } from "../../components/footer/footer.component";


@Component({
  selector: 'app-gemini',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './gemini.component.html',
  styleUrl: './gemini.component.css'
})
export class GeminiComponent {
  title='gemini-inte';
  prompt:string='';
  private lastUserMessage: string = '';
  

  geminiService:GeminiService=inject (GeminiService);
  chathistory:any[]=[]
  constructor(private router: Router){
    this.geminiService.getMessageHistory().subscribe((res)=>{
      if(!res) { return; }
      // Normalize response to a string message
      const text = typeof res === 'string' ? res : (res.message ?? '');
      const trimmed = (text || '').trim();
      if(trimmed.length === 0) { return; }
      // Ignore echoes of the last user message
      if(this.lastUserMessage && trimmed === this.lastUserMessage) {
        return;
      }
      this.chathistory.push({ message: trimmed, isUser: false });
      // Once we got a different AI message, clear the tracker
      this.lastUserMessage = '';
    })
  }
  async sendData(){
    const trimmed = (this.prompt || '').trim();
    if(!trimmed) { return; }

    const data = trimmed;

    // Immediately add user message (guarded and marked)
    this.chathistory.push({ message: trimmed, isUser: true });
    this.lastUserMessage = trimmed;
    this.prompt = '';

    await this.geminiService.generateText(data);
    // AI response will arrive via service subscription above; no local echo
  }

  goBack() {
    this.router.navigate(['/menu']);
  }
  navigateToMenu() {
    this.router.navigate(['/menu']);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  } 
}
