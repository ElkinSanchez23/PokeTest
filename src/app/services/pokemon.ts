import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemons(limit: number = 20, offset: number = 0): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon?limit=${limit}&offset=${offset}`);
  }

  getPokemonSpecies(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/pokemon-species/${id}`);
  }

  getPokemon(name: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/pokemon/${name}`);
  }

  getPokemonDetails(name: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/pokemon/${name}`).pipe(
      switchMap((pokemonData) =>
        this.http.get<any>(`${this.apiUrl}/pokemon-species/${pokemonData.id}`).pipe(
          switchMap((speciesData) =>
            this.http.get<any>(speciesData.evolution_chain.url).pipe(
              map((evolutionData) => ({
                id: pokemonData.id,
                name: pokemonData.name,
                sprites: pokemonData.sprites,
                types: pokemonData.types.map((t: any) => t.type.name),
                stats: pokemonData.stats.map((s: any) => ({
                  name: s.stat.name,
                  value: s.base_stat
                })),
                abilities: pokemonData.abilities.map((a: any) => a.ability.name),
                description: speciesData.flavor_text_entries.find(
                  (f: any) => f.language.name === 'en'
                )?.flavor_text,
                evolution_chain: evolutionData.chain
              }))
            )
          )
        )
      )
    );
  }
}
