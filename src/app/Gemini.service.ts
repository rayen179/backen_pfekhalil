import { Injectable } from '@angular/core';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private generativeAI: GoogleGenerativeAI;
  private messagehistory: BehaviorSubject <any>=new BehaviorSubject(null);
  constructor() {
    // Replace 'your-api-key-here' with your actual API key
    this.generativeAI = new GoogleGenerativeAI('AIzaSyA63CnqRsvnkan44BvhaItGpy7XhVF_m3w');
  }

      async generateText(prompt: string){
      const model = this.generativeAI.getGenerativeModel({model: 'gemini-1.5-flash'});
      this.messagehistory.next({//we will use next to push the data
        from:'user',
        message:prompt
      })
      const result= await model.generateContent(prompt);
      const response= await result.response;
      const text=response.text();
      console.log(text);
      this.messagehistory.next({
        from:'bot',
        message:text
      })
      }
      public getMessageHistory():Observable<any>{
        return this.messagehistory.asObservable();
      }



}
