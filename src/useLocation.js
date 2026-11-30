import { useRouter } from './context';

export default function useLocation() {
  // @ts-ignore
  return useRouter().location;
}
