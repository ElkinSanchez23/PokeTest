import { Component, OnInit} from '@angular/core';
import { PokemonService } from '../services/pokemon';
import { TitleCasePipe } from '@angular/common';
import { PokemonDetailModal } from '../components/pokemon-detail-modal/pokemon-detail-modal';



@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [TitleCasePipe, PokemonDetailModal],
  templateUrl: 'pokeHome.component.html'
})
export class pokeHomeComponent implements OnInit {
  currentPage = 1;
  limit = 20;
  pokemons: any[] =[];
  selectedPokemon: any = null;

  constructor(private pokemonService: PokemonService){}

  ngOnInit(): void {
    this.pokemonService.getPokemons(20).subscribe((data)=>{
      this.pokemons = data.results;
    });
  }
  loadPokemons(page: number) {
    this.currentPage = page;
    const offset = (page - 1) * this.limit;
    this.pokemonService.getPokemons(this.limit, offset).subscribe((data: any) => {
      this.pokemons = data.results;
    });
  }
  showDetails(name: string) {
    this.pokemonService.getPokemonDetails(name).subscribe((details) => {
      this.selectedPokemon = details;
      this.pokemonService.getPokemonSpecies(details.id).subscribe((species) => {
        const flavor = species.flavor_text_entries.find(
          (entry: any) => entry.language.name === 'en'
        );
        this.selectedPokemon.description = flavor ? flavor.flavor_text : 'No description available';
      });
    });
  }
}
