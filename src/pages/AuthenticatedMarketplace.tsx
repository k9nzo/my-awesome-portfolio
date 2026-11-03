import { AuthProvider } from "@/hooks/useAuth";
import Marketplace from "./Marketplace";

const AuthenticatedMarketplace = () => (
  <AuthProvider>
    <Marketplace />
  </AuthProvider>
);

export default AuthenticatedMarketplace;