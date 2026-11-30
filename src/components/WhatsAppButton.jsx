import { whatsappLink } from "../data/menuData";
import Icon from "./Icon";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
    >
      <Icon name="whatsapp" size={18} />
      <span>Order</span>
    </a>
  );
}
