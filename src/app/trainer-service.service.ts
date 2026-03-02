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
    }
    //Add 5 more trainers
  ]);
  // Expose signal as read only
  trainers = this.registry.asReadonly();
}
