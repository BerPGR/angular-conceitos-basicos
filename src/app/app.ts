import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HelloWorldComponent } from './helloworld/helloworld';
import { Minhapagina } from './minhapagina/minhapagina';

@Component({
  selector: 'app-root',
  imports: [HelloWorldComponent, Minhapagina],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'conceitos-basicos';
}
