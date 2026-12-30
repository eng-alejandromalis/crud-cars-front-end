import { Component } from '@angular/core';
import { Carro } from '../../models/carro';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-carroslist',
  styleUrl: './carroslist.scss',
  templateUrl: './carroslist.html',
})
export class Carroslist {

  lista: Carro[] = [];

  constructor(){
    let carro1: Carro = new Carro();
    carro1.id = 1;
    carro1.nome = "Fiesta";
    carro1.marca = "Ford";

    let carro2: Carro = new Carro();
    carro2.id = 1;
    carro2.nome = "Fiesta";
    carro2.marca = "Ford";

    let carro3: Carro = new Carro();
    carro3.id = 1;
    carro3.nome = "Fiesta";
    carro3.marca = "Ford";

    this.lista.push(carro1);
    this.lista.push(carro2);
    this.lista.push(carro3);
  }
}
