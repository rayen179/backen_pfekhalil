import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ProduitService } from '../../components/produit-details/produit.service';
import { IEmployee } from '../../Componends/interfaces/user';
import { InvestissementService } from '../../services/investissement.service';
import { HeaderComponent } from "../../components/header/header.component";
import { FooterComponent } from "../../components/footer/footer.component";

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  userBalance: number = 0; // Solde de l'utilisateur
  user = {
    name: 'Jean Dupont',
    email: 'jean.dupont@email.com',
    phone: '+33 6 12 34 56 78',
    membership: 'Janvier 2023',
    badge: 'Investisseur Gold',
    goldPoints: 1250,
    gainNet: 0, // Nouveau champ pour le gain net
    biography: 'Investisseur passionné par les projets innovants et les technologies émergentes. Plus de 5 ans d\'expérience dans l\'investissement. Je recherche des opportunités prometteuses dans les secteurs tech et énergie verte.',
    monthlyGrowth: '+12% ce mois',
    ranking: 'Top 15% investisseurs'
  };

  goldPointsSystem = [
    {
      value: '1€ = 1 Gold',
      description: 'Conversion standard',
      color: 'gold'
    },
    {
      value: 'Points utilisables',
      description: 'Tous investissements',
      color: 'blue'
    },
    {
      value: 'Validation rapide',
      description: 'Traitement sous 24h',
      color: 'green'
    },
    {
      value: 'Bonus fidélité',
      description: '+5% dès 1000€',
      color: 'purple'
    }
  ];

  navigationItems = [
    { name: 'Portfolio', icon: 'work', active: false, id: 'portfolio' },
    { name: 'Actions', icon: 'flash_on', active: false, id: 'actions' },
    { name: 'Profil', icon: 'settings', active: true, id: 'profile' }
  ];

  // Contenu pour chaque section
  sections = {
    portfolio: {
      title: 'Portfolio',
      icon: 'work',
      content: 'portfolio'
    },
    actions: {
      title: 'Actions',
      icon: 'flash_on',
      content: 'actions'
    },
    profile: {
      title: 'Profil',
      icon: 'settings',
      content: 'profile'
    }
  };

  currentSection = 'profile'; // Section active par défaut
  LoginuserId = '';
  employee: IEmployee | undefined;
  Loginusername='';
  Loginuseremail ='';
  employeeInvestments: any[] = []; // Nouveau tableau pour les investissements de l'employé
  
  constructor(private router: Router,private produitService: ProduitService,private route: ActivatedRoute,private investissementService: InvestissementService) { }

  
  ngOnInit(): void {
    this.setActiveSection('profile');
    // Charger les données de l'employé connecté
    this.loadEmployeeData();

    const id = this.route.snapshot.paramMap.get('id');
    
  }

  loadEmployeeData() {
    //const employeeIdString = localStorage.getItem('employeeId');
    const currentUserString = localStorage.getItem('currentUser');
    if (currentUserString) {
      const currentUser = JSON.parse(currentUserString);
      this.LoginuserId = currentUser.employeeId;
      this.Loginusername = currentUser.employeeName;
      this.Loginuseremail = currentUser.employeeEmail;

    } else {
      this.LoginuserId = '';
    }
    
      
    if (this.LoginuserId !== null) {
      const employeeId = parseInt(this.LoginuserId, 10);
  
      this.produitService.getEmployee(employeeId).subscribe(
        (employee: IEmployee) => {
          this.employee = employee;
          this.userBalance = employee.nb_point || 0;
          
          // Charger les investissements de l'employé
          this.loadEmployeeInvestments(employeeId);
        },
        (error: any) => {
          console.error('Erreur lors du chargement des données employé', error);
          this.userBalance = 0;
        }
      );
    } else {
      console.error('Aucun ID employé trouvé dans le localStorage.');
      this.userBalance = 0;
    }
  }

  loadEmployeeInvestments(employeeId: number) {
    // Utiliser le service InvestissementService pour récupérer les vrais investissements
    this.investissementService.getInvestissementsByEmployeeId(employeeId).subscribe(
      (investments: any[]) => {
        console.log('Investissements reçus:', investments);
        
        this.employeeInvestments = investments.map(inv => ({
          id: inv.id,
          produitName: inv.nameProduit || `Produit ${inv.produitId}`,
          montantInvesti: inv.montantInvesti,
          dateInvestissement: inv.dateInvestissement, // Garder la date originale
          gainNet: inv.gainAjouteNet || 0
        }));
        
        console.log('Investissements mappés:', this.employeeInvestments);
        
        // Calculer le gain net total
        const totalGainNet = this.employeeInvestments.reduce((total, inv) => total + (inv.gainNet || 0), 0);
        this.user.gainNet = totalGainNet;
        
        console.log('Gain net total calculé:', this.user.gainNet);
      },
      (error: any) => {
        console.error('Erreur lors du chargement des investissements de l\'employé', error);
        this.employeeInvestments = [];
        this.user.gainNet = 0;
      }
    );
  }

  setActiveSection(sectionId: string): void {
    // Mettre à jour l'état actif des onglets
    this.navigationItems.forEach(item => {
      item.active = item.id === sectionId;
    });
    
    // Mettre à jour la section courante
    this.currentSection = sectionId;
  }

  navigateToSection(sectionName: string): void {
    const sectionId = this.navigationItems.find(item => item.name === sectionName)?.id;
    if (sectionId) {
      this.setActiveSection(sectionId);
    }
  }

  editProfile(): void {
    console.log('Modifier le profil');
  }

  editPersonalInfo(): void {
    console.log('Modifier les informations personnelles');
  }

  changeProfilePicture(): void {
    console.log('Changer la photo de profil');
  }

  getPortfolioContent() {
    return {
      title: 'Portfolio',
      investments: [
        { name: 'Tech Startup Alpha', amount: '€5,000', return: '+15%', status: 'active' },
        { name: 'Green Energy Corp', amount: '€3,500', return: '+8%', status: 'active' },
        { name: 'AI Solutions Ltd', amount: '€2,750', return: '+22%', status: 'active' }
      ]
    };
  }

  getActionsContent() {
    return {
      title: "Actions",
      actions: this.employeeInvestments.map(inv => ({
        type: 'Investissement',
        description: inv.produitName,
        amount: `€${inv.montantInvesti.toLocaleString()}`,
        date: inv.dateInvestissement,
        gainNet: inv.gainNet
      }))
    };
  }

  navigateToFAQ() {
    this.router.navigate(['/faq']);
  }

  Contact() {
    this.router.navigate(['/contact']);
  }

  menuadmin() {
    this.router.navigate(['/accueil']);
  }
  produitaimer() {
    this.router.navigate(['/produitaimer']);
  }
  logout() {
    Swal.fire({
      title: 'Êtes-vous sûr de vouloir vous déconnecter ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, déconnexion',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('currentUser');
        
        this.router.navigate(['/login']);
      }
    });
  }
}
