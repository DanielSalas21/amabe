import Button from "./Button";
import Instagram from "./Instagram";
import WhatsApp from "./Whatsapp";

export default function Buttons() {
    return (
        <div className="flex flex-col justify-center gap-4 w-full lg:w-1/4 px-4 lg:max-w-3/4">
            <Button title="Instagram" url="https://www.instagram.com/_amabe.mx?lqvp=a2ZtN25nNG11aDRn&utm_source=qr">
                <Instagram width={25} height={25} fill="#481b24" />
            </Button >
            <Button title="WhatsApp" url="https://wa.me/message/FQMSBTU7AZJUA1">
                <WhatsApp width={35} height={35} fill="#481b24" />
            </Button>
        </div>
    )
}