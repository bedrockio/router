import { useRouter } from './context';

export default function useQuery() {
  // @ts-ignore
  return useRouter().query;
}
