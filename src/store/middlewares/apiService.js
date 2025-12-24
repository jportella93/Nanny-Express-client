export const API = Symbol('API');

const createDemoUser = (auth = {}) => {
  const displayName = auth.name || 'Demo User';
  const userPhoto =
    (auth.picture && auth.picture.data && auth.picture.data.url) ||
    auth.photo ||
    'https://picsum.photos/seed/nx-user/120';

  return {
    name: displayName,
    photo: userPhoto,
    fbId: auth.id || 'demo-user',
    nannies: [
      {
        name: 'Alex',
        age: 28,
        photo: 'https://picsum.photos/seed/nx-nanny-1/240',
        description: 'Calm, reliable, and great with toddlers.',
        languages: 'English, Spanish',
        experienceYears: 4,
      },
      {
        name: 'Jordan',
        age: 32,
        photo: 'https://picsum.photos/seed/nx-nanny-2/240',
        description: 'Creative, outdoorsy, and first-aid certified.',
        languages: 'English',
        experienceYears: 7,
      },
    ],
    friends: [
      {
        name: 'Taylor',
        photo: 'https://picsum.photos/seed/nx-friend-1/120',
        fbId: 'friend-1',
        nannies: [
          {
            name: 'Sam',
            age: 26,
            photo: 'https://picsum.photos/seed/nx-nanny-3/240',
            description: 'High-energy and great with school-age kids.',
            languages: 'English',
            experienceYears: 3,
          },
        ],
      },
      {
        name: 'Casey',
        photo: 'https://picsum.photos/seed/nx-friend-2/120',
        fbId: 'friend-2',
        nannies: [
          {
            name: 'Morgan',
            age: 29,
            photo: 'https://picsum.photos/seed/nx-nanny-4/240',
            description: 'Organized and experienced with infants.',
            languages: 'English, French',
            experienceYears: 5,
          },
        ],
      },
    ],
  };
};

export default baseURL => store => next => action => {
  if (action[API]) {
    const options = {      
      headers: {
        'Content-Type': 'Application/JSON'
      },
      method: action[API].method || 'GET',
    }
    if (options.method === 'POST') {
      options.body = JSON.stringify(store.getState().auth)
    } else if (options.method === 'PUT') {
      options.body = JSON.stringify(store.getState().user)
    }

    const url = `${baseURL}${action[API].url}`;
    const isUserFetch = action[API].url === '/user' && options.method === 'POST';
    const isUserUpdate = action[API].url === '/user' && options.method === 'PUT';

    fetch(url, options)
      .then(res => {
        if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
        return res.json();
      })
      .catch(err => {
        // Demo/portfolio fallback: if there's no backend configured (or it's down),
        // return mock data for the core screens instead of crashing the app.
        if (isUserFetch) return createDemoUser(store.getState().auth);
        if (isUserUpdate) return store.getState().user;
        throw err;
      })
      .then(data => {
        const newAction = ({
          ...action,
          type: action.type + '_SUCCESS',
          data
        })
        delete newAction[API];
        store.dispatch(newAction)
      })
      .catch(err => {
        const newAction = ({
          ...action,
          type: action.type + '_FAILURE',
          error: err && err.message ? err.message : String(err)
        })
        delete newAction[API];
        store.dispatch(newAction)
      })
  }
  next(action)
}
