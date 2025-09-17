import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { signupComponent } from './Componends/signup/signup.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterModule, Routes } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from "@angular/material/card";
import { RecaptchaModule, RecaptchaFormsModule } from 'ng-recaptcha';



import { AnalysefeedbackComponent } from './Componends/analysefeedback/analysefeedback.component';

const routes: Routes = [
  { path: 'appmenu', component: AppComponent },
  { path: 'analysefeedback', component: AnalysefeedbackComponent },
  { path: '', redirectTo: '/appmenu', pathMatch: 'full' }
];

@NgModule({
  declarations: [ ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    RecaptchaModule,
    RecaptchaFormsModule,
    MatCardModule,
    FormsModule,
    ReactiveFormsModule,
    
    
    
    signupComponent,
    AppComponent,
    MatToolbarModule,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatTableModule
  ],
  providers: [],
})
export class AppModule {}

// Bootstrap the application with the standalone component
bootstrapApplication(AppComponent, {
  providers: []
});
