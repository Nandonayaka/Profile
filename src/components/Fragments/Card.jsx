import { children } from "react";
import Bu from "../Elements/Button/Btn";

const Card = (props) => {
    const {children} = props;
    return (
        <div className="max-w-xs mx-5 bg-white rounded-2xl shadow-lg overflow-hidden ring-1 ring-gray-100 mb-8">
            {children}
        </div>
    )
};

const Header = (props) => {
    const {img, title, deskripsi} = props;
    return(
        <>
        <img src={img} alt="produk" />
        <div class="p-5">
            <h3 class="text-lg font-semibold text-gray-900">{title}</h3>
            <p class="mt-2 text-sm text-gray-600">
            {deskripsi}
            </p>    
        </div>
        </>
        )
};


const Footer = (props) => {
    const {Harga} = props; 

    const EventClick = () => {
        console.log("BELI");

    };

    return (
        <div className="mt-4 flex items-center justify-between py-1.5 px-2">
            <div className="flex items-center gap-3">
                <button className="px-3 py-1.5 text-sm font-medium rounded-md border border-transparent hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Lihat
                </button>
                <Bu type="submit" text="Beli" variant="px-3 py-1.5 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={EventClick}>
                    
                </Bu>
            </div>
            <span className="text-sm font-semibold text-gray-800">Rp {Harga.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</span>
            </div>

    )
};

Card.Header = Header;
Card.Footer = Footer;
        
    export default Card;
