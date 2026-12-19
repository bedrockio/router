import useLocation from './useLocation';
import useNavigate from './useNavigate';

export function withRouter(Component) {
  return (props) => {
    const location = useLocation();
    const navigate = useNavigate();

    return (
      <Component
        {...props}
        history={{
          push: navigate,
          replace: navigate.replace,
        }}
        location={location}
      />
    );
  };
}
