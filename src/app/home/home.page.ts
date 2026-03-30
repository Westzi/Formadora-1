import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <--- 1. Importe o RouterLink aqui
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonButton,
    RouterLink // <--- 2. Adicione aqui também
  ],
})
export class HomePage {
  constructor() {}
}