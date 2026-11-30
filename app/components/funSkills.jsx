import React from "react";
import Image from "next/image";
import ImageSlider from "./imageSlider";

const FunSkills = () => {
const slidesGD = [
    {src: "/fSkills/bcardFinal.jpg", alt: "Jess' Business Card"},
    {src: "/fSkills/posterMockup.jpg", alt: "Jess' Klint Poster"},
    {src: "/fSkills/BookCover1.png", alt: "Jess' Book Cover 1"},
    {src: "/fSkills/BookCover2.png", alt: "Jess' Book Cover 2"},
    {src: "/fSkills/Trial4Final.jpg", alt: "Jess' Fish Poster 1"},
    {src: "/fSkills/Trial5Final.jpg", alt: "Jess' Fish Poster 2"}
]
const slidesLD = [
    {src: "/Mellow.png", alt: "Mellow Yeller Logo"},
    {src: "/momsfav.png", alt: "Moms Fav Logo"},
    {src: "/recordio.png", alt: "Recordio Logo"},
    {src: "/TaskerPro.png", alt: "TaskerPro Logo"},
    {src: "/fSkills/F.png", alt: "EFY Logo"}
]
const slidesSD = [
    {src: "/fSkills/catchZs.png", alt: "Catch Zs Sticker"},
    {src: "/fSkills/neverSupervise.png", alt: "Never Supervise Sticker"},
    {src: "/fSkills/legalVamp.png", alt: "Vampire Sticker"},
]
const slidesP = [
    {src: "/fSkills/IMG_0012.jpg", alt: "SLC Cityscape"},
    {src: "/fSkills/IMG_0018.jpg", alt: "Pink Verrigated Leaves"},
    {src: "/fSkills/IMG_0095.jpg", alt: "Moab Desert Trail"},
    {src: "/fSkills/IMG_0277.jpg", alt: "A Cute Dog"},
    {src: "/fSkills/IMG_0330.jpg", alt: "Mountainous Landscape"},
    {src: "/fSkills/IMG_0541.jpg", alt: "Sunset Trough Leaves"},
    {src: "/fSkills/IMG_0811.jpg", alt: "Hibiscus Flower"},
]

 return (
 <section id="funSkills" className="place-items-center my-6">
 <h4 className="text-xl text-[#bae8f7] font-bold my-2 py-2 place-self-center">My Fun Skills:</h4>
 <h5 className="text-xl text-[#2b677a] my-2 py-2 place-self-center">-Graphic Design-</h5>
 <ImageSlider slides={slidesGD} />
 <h5 className="text-xl text-[#2b677a] my-2 py-2 place-self-center">-Logo Design-</h5>
<ImageSlider slides={slidesLD} />
<h5 className="text-xl text-[#2b677a] my-2 py-2 place-self-center">-Photography-</h5>
 <ImageSlider slides={slidesP} />
 <h5 className="text-xl text-[#2b677a] my-2 py-2 place-self-center">-Sticker Design-</h5>
<ImageSlider slides={slidesSD} />
 </section>
 )
}

export default FunSkills;