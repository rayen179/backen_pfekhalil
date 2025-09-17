import { Component } from '@angular/core';
import {  inject } from '@angular/core';
import { HttpService } from '../../http.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Answer } from '../interfaces/answers';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-answer-list',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, RouterLink,MatIconModule],
  templateUrl: './answer-list.component.html',
  styleUrl: './answer-list.component.css'
})
export class AnswerListComponent {
  router = inject(Router);
  answerList: Answer[] = [];
  httpService = inject(HttpService);
  toaster = inject(ToastrService);
  route = inject(ActivatedRoute);
  displayedColumns: string[] = [
    'id',
    'name',
    'email',
    'questionId',
    'response',
    'action',

  ];
  ngOnInit() {
    this.getAnswerFromServer();
  }
  getAnswerFromServer() {
    this.httpService.getAllAnswer().subscribe((result) => {
      this.answerList = result;
      console.log(this.answerList);
    });
  }
  delete(id: number) {
    this.httpService.deleteAnswer(id).subscribe(() => {
      console.log('deleted');

      this.getAnswerFromServer();
      this.toaster.success('Answer deleted sucessfully');
    });
  }
  navigateToMenu() {
    this.router.navigate(['/menuadmin']);
  }

logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  } 

}
