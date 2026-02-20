import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SeriesService } from '../../services/series-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-new',
  imports: [ReactiveFormsModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class New {

  mensajeRespuesta: string = '';

  form = new FormGroup({

    title: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    channel: new FormControl('', [
      Validators.required,
    ]),
    rating: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(10)
    ]),
  })

  constructor(
    private seriesSevice: SeriesService,
    private router: Router
  ) { }

  onSubmit(): void {
    if (this.form.invalid) return; //refuerzo a los validators, doble seguridad

    const payload = {
      title: this.form.value.title!,
      channel: this.form.value.channel!,
      rating: this.form.value.rating!
    }

    this.seriesSevice.create(payload).subscribe({
      next: (Response) => {
        console.log('Respuesta del POST: ', Response)
        this.mensajeRespuesta = `Serie registrada correctamente. ID: ${Response._id}`

        //luego de 3 segundos devuelve a home
        setTimeout(() => {
          this.router.navigate(['home'])
        }, 3000)
      },
      error: (err) => {
        console.error('Error al crear la serie', err)
      }
    })
  }

}
