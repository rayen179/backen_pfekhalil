import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { IQuestion } from './Componends/interfaces/question';
import { Observable } from 'rxjs';
import { IEmployee } from './Componends/interfaces/user';
import { Answer } from './Componends/interfaces/answers';
import { API_CONFIG, buildApiUrl } from './services/api-config';

@Injectable({
  providedIn: 'root',
})
export class HttpService {

  http = inject(HttpClient);
  toaster: any;


  //API for employee
  postLogin(employee: IEmployee) {
    return this.http.post(buildApiUrl('/api/Employee/login/'), employee); // Assurez-vous que l'URL correspond à celle de votre API
  }

  createEmployee(employee: IEmployee) {
    return this.http.post(buildApiUrl('/api/Employee/register/'), employee);
  }

  getEmployee(employeeId: number) {
    return this.http.get<IEmployee>(
      buildApiUrl('/api/Employee/' + employeeId)
    );
  }

  getAllEmployee() {
    console.log('getAllEmployee', localStorage.getItem('token'));
    return this.http.get<IEmployee[]>(buildApiUrl('/api/Employee'));
  }


  updateEmployee(employeeId: number, employee: IEmployee) {

    return this.http.put<IEmployee>(
      buildApiUrl('/api/Employee/' + employeeId),
      employee
    );
  }
  deleteEmployee(employeeId: number) {
    return this.http.delete(buildApiUrl('/api/Employee/' + employeeId));
  }
  //API for Answer
  createAnswer(responses: { questionId: number; response: string }[]): Observable<any> {
    return this.http.post<Answer>(buildApiUrl('/api/Answer/'), responses);
  }

  getAnswer(reponseID: number) {
    return this.http.get<Answer>(
      buildApiUrl('/api/Answer/' + reponseID)
    );
  }

  getAllAnswer() {
    console.log('getAllAnswer', localStorage.getItem('token'));
    return this.http.get<Answer[]>(buildApiUrl('/api/Answer'));
  }


  updateAnswer(reponseId: number, reponse: Answer) {

    return this.http.put<Answer>(
      buildApiUrl('/api/Answer/' + reponseId),
      reponse
    );
  }
  deleteAnswer(reponseId: number) {
    return this.http.delete(buildApiUrl('/api/Answer/' + reponseId));
  }
  //API for Question
  createQuestion(question: IQuestion) {
    return this.http.post(buildApiUrl('/api/Question/'), question);
  }

  getQuestion(questionId: number) {
    return this.http.get<IQuestion>(
      buildApiUrl('/api/Question/' + questionId)
    );
  }

  getAllQuestion() {
    console.log('getAllQuestion', localStorage.getItem('token'));
    return this.http.get<IQuestion[]>(buildApiUrl('/api/Question'));
  }


  updateQuestion(questionId: number, question: IQuestion) {

    return this.http.put<IQuestion>(
      buildApiUrl('/api/Question/' + questionId),
      question
    );
  }
  deleteQuestion(questionId: number) {
    return this.http.delete(buildApiUrl('/api/Question/' + questionId));
  }


}
