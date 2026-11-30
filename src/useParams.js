import { useRouter } from './context';

export default function useParams() {
  // @ts-ignore
  return useRouter().current?.params;
}
