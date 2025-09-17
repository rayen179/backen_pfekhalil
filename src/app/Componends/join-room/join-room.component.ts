import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ChatService } from '../chat/chat.service';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
// app.module.ts ou ton module spécifique
import { ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from "../../components/header/header.component";
@Component({
  selector: 'app-join-room',
  standalone: true,
  imports: [ReactiveFormsModule, HeaderComponent],
  templateUrl: './join-room.component.html',
  styleUrls: ['./join-room.component.css']
})
export class JoinRoomComponent implements OnInit {
  joinRoomForm!: FormGroup;
  fb = inject(FormBuilder);
  router = inject(Router);
  chatService = inject(ChatService);
  sanitizer = inject(DomSanitizer);

  defaultImage = 'https://cdn.pixabay.com/photo/2023/07/24/23/30/chat-8147986_1280.jpg';
  profileImage: SafeUrl | string = this.defaultImage;
  selectedFile: File | null = null;

  ngOnInit(): void {
    const username = localStorage.getItem('nomUtilisateur') || '';
    const savedImage = localStorage.getItem('profileImage');

    if (savedImage) {
      this.profileImage = savedImage;
    }

    this.joinRoomForm = this.fb.group({
      user: [username, Validators.required],
      room: ['', Validators.required]
    });

    if (username) {
      this.joinRoomForm.get('user')?.disable();
    }
  }

  triggerFileInput() {
    document.getElementById('profileImageInput')?.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      this.previewImage();
    }
  }

  previewImage() {
    if (!this.selectedFile) return;

    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.profileImage = this.sanitizer.bypassSecurityTrustUrl(e.target.result);
    };
    reader.readAsDataURL(this.selectedFile);
  }

  async joinRoom() {
    const userValue = this.joinRoomForm.get('user')?.disabled
      ? localStorage.getItem('nomUtilisateur') || ''
      : this.joinRoomForm.value.user;

    const roomValue = this.joinRoomForm.value.room;

    // Sauvegarder l'image si elle a été modifiée
    if (this.selectedFile) {
      const imageBase64 = await this.convertFileToBase64(this.selectedFile);
      localStorage.setItem('profileImage', imageBase64);
    }

    sessionStorage.setItem("user", userValue);
    sessionStorage.setItem("room", roomValue);

    this.chatService.joinRoom(userValue, roomValue)
      .then(() => {
        this.router.navigate(['chat']);
      }).catch((err) => {
        console.log(err);
      });
  }

  private convertFileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  }
}
