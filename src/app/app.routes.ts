import { Routes } from '@angular/router';
import { LoginComponent } from './Componends/login/login.component';
import { signupComponent } from './Componends/signup/signup.component';
import { FedbackComponent } from './Componends/fedback/fedback.component';

import { CreeQuestionComponent } from './Componends/cree-question/cree-question.component';
import { ForgetpasswrdComponent } from './Componends/forgetpasswrd/forgetpasswrd.component';

import { EmployeeFormComponent } from './Componends/employee-form/employee-form.component';
import { QuestionListComponent } from './Componends/question-list/question-list.component';

import { AnswerListComponent } from './Componends/answer-list/answer-list.component';
import { GeminiComponent } from './Componends/gemini/gemini.component';
import { ExpertConseilComponent } from './components/expert-conseil/expert-conseil.component';
import { AnalysefeedbackComponent } from './Componends/analysefeedback/analysefeedback.component';
import { AnalyticsDashboardComponent } from './Componends/analytics-dashboard/analytics-dashboard.component';
import { AdminComponent } from './components/admin/admin.component';
import { QuizComponent } from './components/quiz/quiz.component';
import { MenuComponent } from './components/menu/menu.component';
import { MenuadminComponent } from './components/menuadmin/menuadmin.component';
import { EditQuestionComponent } from './components/edit-question/edit-question.component';
import { EditEmployeeComponent } from './components/edit-employee/edit-employee.component';
import { CalculeComponent } from './components/calcule/calcule.component';
import { FAQComponent } from './components/faq/faq.component';
import { ContactComponent } from './components/contact/contact.component';
import { AcceuilComponent } from './components/acceuil/acceuil.component';
import { WelcomeComponent } from './components/acceuil';
import { StartDesignComponent } from './components/start-design/start-design.component';
import { ProduitComponent } from './components/produit/produit.component';
import { ExpertJuridiqueComponent } from './components/expert-juridique/expert-juridique.component';
import { ProduitDetailsComponent } from './components/produit-details/produit-details.component';
import { ProduitsaimerComponent } from './components/produitsaimer/produitsaimer.component';
import { AjouteProduitComponent } from './components/ajoute-produit/ajoute-produit.component';
import { ValidationComponent } from './produit/validation/validation.component';

import { EmployeeListComponent } from './Componends/employee-list/employee-list.component';
import { ProfileComponent } from './produit/profile/profile.component';
import { DemandeComponent } from './components/demande/demande.component';
import { UpdatepasswordComponent } from './Componends/updatepassword copy/updatepassword.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { InvestissementComponent } from './components/investissement/investissement.component';
import { DashboardInvestissementsComponent } from './components/dashboard-investissements/dashboard-investissements.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ChatComponent } from './Componends/chat/chat.component';
import { JoinRoomComponent } from './Componends/join-room/join-room.component';
import { ExpertDashboardComponent } from './components/expert-dashboard/expert-dashboard.component';
import { ProduitsEmployeeComponent } from './components/produits-employee/produits-employee.component';
import { AppointmentComponent } from './components/appointment/appointment.component';
import { AjouteDemandeComponent } from './components/ajoute-demande/ajoute-demande.component';
import { ValidationExpertComponent } from './produit/validation-expert/validation-expert.component';











export const routes: Routes = [
  //Employee
  { title: "Employee", path: 'employee-list', component: EmployeeListComponent },
  { title: "profile", path: 'profile', component: ProfileComponent },
  
  // Auth
  { title: "Login", path: 'login', component: LoginComponent },
  { title: "Signup", path: 'signup', component: signupComponent },
  { title: "Mot de passe oublié", path: 'forgetpassword', component: ForgetpasswrdComponent },
  
   { title: "Mot de passe oublié", path: 'forgetpassword', component: ForgetpasswrdComponent },
  { title: "Mise à jour du mot de passe", path: 'updatepassword', component: UpdatepasswordComponent },
  { title: "Mot de passe oublié", path: 'forgot-password', component: ForgotPasswordComponent },
  { title: "Réinitialiser le mot de passe", path: 'reset-password/:token', component: ResetPasswordComponent },
  {path: 'join-room', component: JoinRoomComponent},
  {path: 'chat', component: ChatComponent},
  // Accueil
  { title: "Accueil", path: 'accueil', component: AcceuilComponent },
  { title: "Design", path: 'design', component: StartDesignComponent },
  { title: "calcul", path: 'calcul', component: CalculeComponent },


  // Menu
  { title: "Menu", path: 'menu', component: MenuComponent },
  { title: "Menu Admin", path: 'menuadmin', component: MenuadminComponent },

  // Admin
  { title: "Admin", path: 'admin', component: AdminComponent },

  // FAQ & Contact
  { title: "FAQ", path: 'faq', component: FAQComponent },
  { title: "Contact", path: 'contact', component: ContactComponent },

  // Feedback
  { title: "Feedback", path: 'feedback', component: FedbackComponent },
  { title: "Analyse Feedback", path: 'analysefeedback', component: AnalysefeedbackComponent },

  // Quiz
  { title: "Quiz", path: 'quiz', component: QuizComponent },
  { title: "Welcome", path: '', component: WelcomeComponent },

  // Analytics
  { title: "Dashboard Analytics", path: 'analyticsdashboard', component: AnalyticsDashboardComponent },

  // Questions
  { title: "Créer Question", path: 'cree-question', component: CreeQuestionComponent },
  { title: "Modifier Question", path: 'edit-question/:id', component: EditQuestionComponent },
  { title: "Liste Questions", path: 'question-list', component: QuestionListComponent },
  { title: "Question par ID", path: 'question/:id', component: CreeQuestionComponent },

  // Réponses
  { title: "Liste Réponses", path: 'answer-list', component: AnswerListComponent },

  // Gemini
  { title: "Gemini", path: 'gemini', component: GeminiComponent },

  // Employés
  { title: "Créer Employé", path: 'create-employee', component: EmployeeFormComponent },
  { title: "Modifier Employé", path: 'edit-employee/:id', component: EditEmployeeComponent },
  { title: "Employé par ID", path: 'employee/:id', component: EmployeeFormComponent },
  { title: "Expert Dashboard", path: 'ExpertDashboard', component: ExpertDashboardComponent },

  // Produits
  
  
  { title: "Produit", path: 'produit', component: ProduitComponent },
  { title: "Détail Produit", path: 'produit-details/:id', component: ProduitDetailsComponent },
  { title: "Produit aimer", path: 'produitaimer', component: ProduitsaimerComponent },
  { title: "Ajoute Produit", path: 'ajouteProduit', component: AjouteProduitComponent },
  { title: "Validation Produit", path: 'validation', component: ValidationComponent },
  { title: 'Produits de l\'employé',path: 'employe/:employeeId/produits',component: ProduitsEmployeeComponent},
  
  // Investissements (détails)
  { title: "Investissements", path: 'investissements', component: InvestissementComponent },
  { title: "Investissements", path: 'DashboardInvestissements', component: DashboardInvestissementsComponent },
  { title: "header", path: 'header', component: HeaderComponent },
  { title: "Footer", path: 'Footer', component: FooterComponent },


  //Demande
  { title: "demande", path: 'demande', component: DemandeComponent },
  { title: "AjouteDemandeComponent", path: 'AjouteDemandeComponent', component: AjouteDemandeComponent },
  { title: "AppointmentComponent", path: 'AppointmentComponent', component: AppointmentComponent },
  { title: "ValidationExpertComponent", path: 'ValidationExpertComponent', component: ValidationExpertComponent },
 

  
  

  // Experts Conseil
  { title: "Expert Conseil", path: 'expert', component: ExpertConseilComponent },

  // Experts Juridiques
  { title: "Expert Juridique", path: 'expertjuridique', component: ExpertJuridiqueComponent },
];
