import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms'; // 1. Importa el módulo

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    ReactiveFormsModule // 2. Agrégalo aquí en el arreglo de imports
  ],

})
export class FolderPageModule {}
