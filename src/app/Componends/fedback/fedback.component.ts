import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';

import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  FormArray,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { HttpService } from '../../http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Answer } from '../interfaces/answers';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-fedback',
  standalone: true,
  imports: [MatIconModule,CommonModule, MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './fedback.component.html',
  styleUrls: ['./fedback.component.css', '/src/assets/css/style.css'],
})
export class FedbackComponent {

  formBuilder = inject(FormBuilder);
  httpService = inject(HttpService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  location = inject(Location);

  isEdit = false;

  displayedColumns: string[] = ['id', 'name', 'email', 'questionId', 'response'];

  answerList: Answer[] = [];
  responseId!: number;
  questions = [
    { id: 0, text: '', response: '' }
  ];

  reponseForm = this.formBuilder.group({
    name: [''],
    email: [''],
    responses: this.formBuilder.array(
      this.questions.map((question) =>
        this.formBuilder.group({
          questionId: [question.id, Validators.required],
          response: ['', Validators.required],
        })
      )
    ),
  });

  get responses() {
    return this.reponseForm.get('responses') as FormArray;
  }

  ngOnInit() {
    this.responseId = this.route.snapshot.params['id'];
    this.httpService.getAllQuestion().subscribe(
      (questions) => {
        // Ajouter un champ 'response' vide à chaque question et s'assurer que l'ID est défini
        this.questions = questions.map((question) => ({
          id: question.id ?? 0,  // Utilise 0 comme valeur par défaut si l'ID est undefined
          text: question.text,
          response: ''  // Ajoute un champ 'response' vide
        }));
        this.initializeForm(); // Initialisez le formulaire avec les questions
      },
      (error) => {
        console.error('Erreur lors de la récupération des questions', error);
      }
    );

    if (this.responseId) {
      this.isEdit = true;
      this.httpService.getAnswer(this.responseId).subscribe((result) => {
        console.log(result);
        this.reponseForm.patchValue(result);
        this.reponseForm.controls.email.disable();
        localStorage.clear();
      });
    }
  }

  initializeForm() {
    this.reponseForm = this.formBuilder.group({
      name: [''],
      email: [''],
      responses: this.formBuilder.array(
        this.questions.map((question) =>
          this.formBuilder.group({
            questionId: [question.id, Validators.required],
            response: ['', Validators.required],
          })
        )
      ),
    });
  }

  OnSubmit() {
    if (confirm('Êtes-vous sûr de vouloir soumettre le feedback?')) {
      if (this.reponseForm.valid) {
        const feedbackData = this.reponseForm.value;

        // Créez un tableau de réponses avec `questionId` et `response`, en filtrant les réponses invalides
        const responsesToSend = (feedbackData.responses || []).filter(responseGroup =>
          responseGroup.questionId != null && responseGroup.response != null
        ).map((responseGroup) => ({
          questionId: responseGroup.questionId as number, // Assertion que questionId est un nombre
          response: responseGroup.response as string // Assertion que response est une chaîne de caractères
        }));

        // Débogage : Afficher les données avant de les envoyer
        console.log('Données envoyées au backend:', feedbackData);

        // Itération sur les réponses et envoi de chaque réponse à la base de données
        responsesToSend.forEach((response, index) => {
          const reponse: Answer = {
            id: 0, // Supposons que l'ID soit auto-généré
            name: feedbackData.name || '', // Utilisation d'une chaîne vide si name est null
            email: feedbackData.email || '', // Utilisation d'une chaîne vide si email est null
            questionId: response.questionId, // L'ID de la question
            response: response.response, // La réponse de l'utilisateur
          };

          // Afficher dans la console le `questionId` et la réponse
          console.log(`Question ${index + 1}:`, {
            questionId: response.questionId,
            response: response.response,
          });

          // Envoi de chaque réponse
          this.httpService.createAnswer([reponse]).subscribe(
            (result) => {
              console.log('Réponse de l\'API:', result); // Affiche la réponse de l'API

            },
            (error) => {
              console.error('Erreur lors de l\'ajout du feedback', error); // Affiche l'erreur détaillée

            }
          );
        });

        // Navigation après soumission (facultatif)
        this.router.navigateByUrl('/appmenu');
      }
    } else {
      console.log('Soumission annulée');

    }
  }

  goBack(): void {
    this.location.back();
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  navigateToAdmin() {
    this.router.navigate(['/menu']);
  }

}
