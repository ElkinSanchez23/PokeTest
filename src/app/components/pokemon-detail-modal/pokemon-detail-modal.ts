import { TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-pokemon-detail-modal',
  standalone: true,
  imports :[TitleCasePipe],
  templateUrl: './pokemon-detail-modal.html',
})
export class PokemonDetailModal {
  @Input() pokemon: any;
  @Output () close = new EventEmitter<void>();

}
