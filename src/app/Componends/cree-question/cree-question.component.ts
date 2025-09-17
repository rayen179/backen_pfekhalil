import { Component, inject, Input } from '@angular/core';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { HttpService } from '../../http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { IQuestion } from '../interfaces/question';

@Component({
  selector: 'app-cree-question',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cree-question.component.html',
  styleUrl: './cree-question.component.css'
})
export class CreeQuestionComponent {
  formBuilder = inject(FormBuilder);
  httpService = inject(HttpService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  toaster = inject(ToastrService);

  @Input() isConfirmation?: boolean;
  @Input() message?: string;

  questionForm = this.formBuilder.group({
    text: ['', [Validators.required]],
  });

  questionId!: number;
  isEdit = false;

  ngOnInit() {
    this.questionId = this.route.snapshot.params['id'];
    if (this.questionId) {
      this.isEdit = true;
      this.loadQuestionData();
    }
  }

  loadQuestionData() {
    this.httpService.getQuestion(this.questionId).subscribe({
      next: (result) => {
        this.questionForm.patchValue(result);
      },
      error: (err) => {
        this.toaster.error('Failed to load question data');
        console.error(err);
      }
    });
  }

  save() {
    if (this.questionForm.invalid) {
      this.toaster.warning('Please fill all required fields');
      return;
    }

    const question: IQuestion = {
      id: this.isEdit ? this.questionId : 0, // Conserve l'ID en mode édition
      text: this.questionForm.value.text!,
    };

    const operation = this.isEdit
      ? this.httpService.updateQuestion(this.questionId, question)
      : this.httpService.createQuestion(question);

    operation.subscribe({
      next: () => {
        const message = this.isEdit
          ? 'Question updated successfully'
          : 'Question created successfully';
        this.toaster.success(message);
        this.router.navigateByUrl('/appmenu');
      },
      error: (err) => {
        const message = this.isEdit
          ? 'Failed to update question'
          : 'Failed to create question';
        this.toaster.error(message);
        console.error(err);
      }
    });
  }
}
