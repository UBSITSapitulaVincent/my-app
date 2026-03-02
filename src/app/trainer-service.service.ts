import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TrainerServiceService {
private registry = signal([
    { name: 'Ash Ketchum',
      team: ['Pikachu', 'Charizard'],
      items: ['LightBall', 'Charizardite y']
    },

    { name: 'Misty',
      team: ['Starmy', 'Psyduck', 'Gyarados'],
      items: ['Mystic Water', 'None', 'Gyaradosite']
    },
    { name: 'Brock',
      team: ['Steelix', 'Geodude', 'Crobat'],
      items: ['Steelixite', 'Hard Stone', 'None']
    },

    { name: 'Cynthia',
      team: ['Garchomp', 'Milotic', 'Lucario'],
      items: ['Garchompite', 'Leftovers', 'Lucarionite']
    },

    { name: 'Red',
      team: ['Snorlax', 'Lapras', 'Blastoise'],
      items: ['Sitrus Berry', 'Never-Melt Ice', 'Blastoisinite']
    }
  ]);
  // Expose signal as read only
  trainers = this.registry.asReadonly();
}
