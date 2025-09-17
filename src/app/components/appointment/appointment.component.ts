import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent {
  appointmentForm: FormGroup;
  isSubmitted = false;
  timeSlots: string[] = [];
  availableSlots: string[] = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.generateTimeSlots();
    this.appointmentForm = this.fb.group({
      clientName: ['', [Validators.required, Validators.minLength(2)]],
      clientEmail: ['', [Validators.required, Validators.email]],
      clientPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      appointmentDate: ['', [Validators.required]],
      appointmentTime: ['', [Validators.required]],
      serviceType: ['', [Validators.required]],
      notes: ['']
    });

    // Écouter les changements de date pour vérifier les disponibilités
    this.appointmentForm.get('appointmentDate')?.valueChanges.subscribe(date => {
      if (date) {
        this.checkAvailableSlots(date);
      }
    });
  }

  // Méthode pour obtenir la date du jour au format YYYY-MM-DD
  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  generateTimeSlots() {
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        this.timeSlots.push(time);
      }
    }
  }

  checkAvailableSlots(date: string) {
    // Simulation de vérification des disponibilités
    // En réalité, vous feriez une requête à votre API
    this.availableSlots = this.timeSlots.filter(slot => 
      Math.random() > 0.3 // Simulation: 70% des créaux disponibles
    );
  }

  onSubmit() {
    this.isSubmitted = true;
    
    if (this.appointmentForm.valid) {
      const appointmentData = this.appointmentForm.value;
      
      // Envoyer les données au serveur
      // Note: Adaptez l'URL à votre API réelle
      this.http.post('/api/appointments', appointmentData).subscribe({
        next: (response) => {
          console.log('Rendez-vous créé avec succès:', response);
          alert('Rendez-vous confirmé !');
          this.resetForm();
        },
        error: (error) => {
          console.error('Erreur lors de la création du rendez-vous:', error);
          alert('Erreur lors de la prise de rendez-vous');
        }
      });
    }
  }

  resetForm() {
    this.appointmentForm.reset();
    this.isSubmitted = false;
    this.availableSlots = [];
  }

  get f() {
    return this.appointmentForm.controls;
  }
}