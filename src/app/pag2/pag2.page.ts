import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // 1. Importante para o link funcionar
import { 
  IonContent, 
  IonButton, 
  IonIcon // 2. Adicione o Icon aqui
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons'; // 3. Para carregar os ícones
import { arrowBackOutline } from 'ionicons/icons'; // 4. O ícone específico

@Component({
  selector: 'app-pag2',
  templateUrl: './pag2.page.html',
  styleUrls: ['./pag2.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, RouterLink], // 5. Registre aqui
})
export class Pag2Page {
  constructor() {
    // 6. Registre o ícone para ele aparecer na tela
    addIcons({ arrowBackOutline });
  }
}
