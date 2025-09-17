// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

const ShipperTopBar = () => {
    return (
        <div className="h-12 w-full flex items-center gap-2 px-4 bg-[#000a4A] text-gray-300 pl-46">
            <img
                src="https://play-lh.googleusercontent.com/wHmN9v6UkP8sC7bdnkizj97yVABqmpDFyyuhCp6G8q0LxLtSq5N9u5Nwr_QRaBmIyh8"
                alt="LOGO"
                className="h-8 w-8 object-contain"
            />
            <h2 className="text-2xl font-semibold">Shipper Center</h2>
        </div>
    );
};

export default ShipperTopBar;
