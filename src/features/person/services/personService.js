import { tmdbApi } from '../../../services/api';

export const personService = {
    getPersonDetails: (id) =>
        tmdbApi.get(`/person/${id}`, {
            params: { append_to_response: 'combined_credits,external_ids,images' },
        }),
};
