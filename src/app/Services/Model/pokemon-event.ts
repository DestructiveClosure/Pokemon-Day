// Creating a model for output event
export interface PokemonEvent {
    id: number,
    action?: 'opened' | 'favourited';
}
