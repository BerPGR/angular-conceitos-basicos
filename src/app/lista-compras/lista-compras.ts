import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemLista } from './listaItem';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compras.html',
  styleUrl: './lista-compras.css',
})
export class ListaCompras {
  items: ItemLista[] = [];
  item: string = '';

  adicionarItem() {
    const itemLista = new ItemLista();
    itemLista.nome = this.item;
    itemLista.id = this.items.length + 1;
    this.items.push(itemLista);
    this.clearItem();
  }

  clearItem() {
    this.item = '';
  }

  riscarItem(item: ItemLista) {
    item.comprado = !item.comprado;
  }

  limparLista() {
    this.items = [];
  }
}
