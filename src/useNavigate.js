import { useRouter } from './context';

export default function useNavigate() {
  return useRouter().navigate;
}
