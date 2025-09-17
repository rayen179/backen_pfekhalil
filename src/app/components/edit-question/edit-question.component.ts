import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from '../../http.service';
import { IQuestion } from '../../Componends/interfaces/question';
import { Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-edit-question',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './edit-question.component.html',
  styleUrls: ['./edit-question.component.css']
})
export class EditQuestionComponent implements OnInit {
  question: IQuestion | undefined;
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private httpService: HttpService,
    private location: Location
  ) {}

  ngOnInit() {
    this.loadQuestion();
  }

  loadQuestion() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.isLoading = true;
    this.httpService.getQuestion(id).subscribe({
      next: (question) => {
        this.question = question;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Gérer l'erreur
      }
    });
  }

  updateQuestion(updatedQuestion: IQuestion) {
    this.isLoading = true;
    this.httpService.updateQuestion(updatedQuestion.id, updatedQuestion).subscribe({
      next: () => {
        this.isLoading = false;
        this.location.back(); // Retour à la liste après mise à jour
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Gérer l'erreur
      }
    });
  }

  goBack() {
    this.location.back();
  }
}