import { Component } from '@angular/core';
import { Carroslist } from '../carroslist/carroslist';

@Component({
  imports: [Carroslist],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
