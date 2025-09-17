import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Location } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [RouterLink,MatIconModule,CommonModule, MatCardModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent implements OnInit {
    router = inject(Router);  
  questions: Question[] = [
    {
      id: 1,
      question: "Lequel des énoncés suivants correspond le mieux au principe de responsabilité unique du code propre?",
      options: ["Une classe doit avoir plusieurs fonctionnalités indépendantes",
         "Une classe ne devrait gérer qu'une seule responsabilité ou préoccupation",
          "Une classe doit hériter de plusieurs classes parentes",
           "Une classe devrait inclure autant de méthodes que possible"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "En Java ou. NET, pourquoi est-il important d'utiliser des noms significatifs pour les variables et les méthodes?",
      options: ["Il augmente la vitesse d'exécution",
         "Il réduit la consommation de mémoire",
          "Il améliore la lisibilité et la maintenabilité du code",
           "Cela aide à cacher la logique d'implémentation"],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "Lequel des éléments suivants est considéré comme une mauvaise pratique à la fois en Java et en. NET?",
      options: ["Utilisation de l'injection de dépendance ",
         "Leonard de Vinci",
          "Avoir de longues méthodes avec de multiples responsabilités",
           "Garder les classes petites et concentrées"],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "Quel est le principal avantage d'utiliser des conventions de formatage et de dénomination de code cohérentes dans un projet?",
      options: ["Il évite la duplication de code",
         "Il permet d'exécuter le code plus rapidement",
          "Il permet une intégration plus facile avec des bibliothèques tierces",
           "Il améliore la collaboration et la compréhension de l'équipe"],
      correctAnswer: 3
    },
    {
      id: 5,
      question: "Quelle pratique de codage permet d'éviter les nombres magiques dans le code?",
      options: ["Utilisation de la réflexion",
         "Déclarer des constantes avec des noms descriptifs",
          "Écrire du code en ligne",
           "Utilisation de blocs try-catch"],
      correctAnswer: 1
    },
    {
      id: 6,
      question: "Vrai ou faux: En Java et en. NET, les méthodes devraient idéalement comporter moins de 30 lignes de code.",
      options: ["Vrai", "faux"],
      correctAnswer: 0
    },
    {
      id: 7,
      question: "Vrai ou faux: Il est acceptable de laisser du code commenté dans la version finale s'il peut être réutilisé ultérieurement.",
      options: ["Vrai", "faux"],
      correctAnswer: 1
    },
    {
      id: 8,
      question: "Vrai ou faux: L'écriture de tests unitaires fait partie des bonnes pratiques de codage et contribue à la qualité du code en Java et .NET.",
      options: ["Vrai", "faux"],
      correctAnswer: 0
    },
    {
      id: 9,
      question: "Remplissez le blanc: En utilisant __________ aide à découpler les dépendances de classe et améliore la testabilité en Java et .NET.",
      options: ["injection de dépendance", "un framework IoC comme Spring ou .NET Core",
         "une architecture basée sur les services",
          "une fabrique d'objets (factory pattern)"],
      correctAnswer: 0
    },
    {
      id: 10,
      question: "Pourquoi la gestion des exceptions est-elle importante à la fois en Java et en. NET?",
      options: ["Il aide à optimiser automatiquement les performances",
         "Il empêche le code de compiler avec des bogues", 
         "Il permet une récupération gracieuse des erreurs d'exécution",
        "Il cache la logique de l'application"],
      correctAnswer: 2
    }
  ];

  currentQuestionIndex = 0;
  userAnswers: number[] = [];
  quizCompleted = false;
  score = 0;

  constructor(private location: Location) {}

  ngOnInit() {
    this.userAnswers = new Array(this.questions.length).fill(-1);
  }

  selectAnswer(answerIndex: number) {
    this.userAnswers[this.currentQuestionIndex] = answerIndex;
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    } else {
      this.calculateScore();
      this.quizCompleted = true;
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  calculateScore() {
    this.score = this.userAnswers.reduce((total, answer, index) => {
      return total + (answer === this.questions[index].correctAnswer ? 1 : 0);
    }, 0);
  }

  get progress() {
    return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
  }

  isAnswerSelected(answerIndex: number): boolean {
    return this.userAnswers[this.currentQuestionIndex] === answerIndex;
  }

  isCorrectAnswer(answerIndex: number): boolean {
    return this.questions[this.currentQuestionIndex].correctAnswer === answerIndex;
  }

  goBack(): void {
    this.location.back();
  }
  navigateToMenu() {
    this.router.navigate(['/menu']);
  }

logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  } 
}
