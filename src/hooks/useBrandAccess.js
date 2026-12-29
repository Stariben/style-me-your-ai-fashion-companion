import { useQuery } from '@tanstack/react-query';
import { brandAdmin } from '@/lib/brandAdmin';

// True for invited brands and admins (an invited user without a brand space yet gets a 404)
export default function useBrandAccess() {
  const { data } = useQuery({
    queryKey: ['brandAccess'],
    queryFn: async () => {
      try {
        return (await brandAdmin('get')).invited !== false;
      } catch (e) {
        return e.message.startsWith('Créez');
      }
    },
  });
  return !!data;
}