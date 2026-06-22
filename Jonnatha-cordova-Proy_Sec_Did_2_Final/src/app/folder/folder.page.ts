import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    ReactiveFormsModule
  ]
})
export class FolderPage implements OnInit {
  // 1. Declaración de variables que usas en el HTML
  public folder!: string;
  public contactForm!: FormGroup;

  constructor(private activatedRoute: ActivatedRoute) { }

  ngOnInit() {

  this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;

  this.contactForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    mensaje: new FormControl('')
  });

}

  // 3. Función que se ejecuta al presionar el botón de enviar
  enviarFormulario() {

  if (this.contactForm.valid) {

    alert('Formulario enviado correctamente');

    console.log(this.contactForm.value);

    this.contactForm.reset();

  } else {

    alert('Debes completar todos los campos correctamente');

  }

}
}
