import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';

import { HomeComp } from './home-comp/home-comp';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, HomeComp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PracticeAsOf0803');
}
