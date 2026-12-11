// export interface Pokemon {
//     id: number,
//     name: string,
//     baseExperience?: number,
//     height: number,
//     weight: number,
//     image?: string | null,
//     action?: 'opened' | 'favourited';
// }

// Changed modal to meet API response data structure

export interface Pokemon {
  id: number;
  name: string;
  baseExperience?: number;
  height?: number;
  weight?: number;
  image?: string | null;
  action?: 'opened' | 'favourited';
  stats?: {
    name: string;
    value: number;
  }[];
}

/*

const pokemon = {
    id: data.id,
    name: data.name,
    baseExperience: data.base_experience,
    height: data.height,
    weight: weight,
    image: data.sprites.front_default,
};

HTML Form to add Pokemon
name
height
weight
baseExperience

*/
