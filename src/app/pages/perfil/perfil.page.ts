import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonItem, IonLabel, IonCard, IonCardContent, IonList, IonCardSubtitle, IonCardTitle, IonCardHeader, IonAvatar, IonButtons, IonBackButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonIcon, IonItem, IonLabel, IonCard, IonCardContent, IonList, IonCardSubtitle, IonCardTitle, IonCardHeader, IonAvatar, IonButtons, IonBackButton]
})
export class PerfilPage implements OnInit {
guardarCambios: any;
datosValidos: any;
usuario: any;

  constructor() { }

  ngOnInit() {
  }

}
