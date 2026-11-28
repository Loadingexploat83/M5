
export default function Article({imgSrc, title, description}){
    return(
    <article className="max-w-sm rounded-xl border border-gray-200 shadow-md overflow-hidden m-1.5">
        <img src={imgSrc} alt="" class="w-full h-48 object-cover" />
        <div className="p-6">
            <h2 className="text-xl font-bold mb-2"> 
                {title}
            </h2>
            <p className="text-gray-600 mb-4"> 
                {description}
            </p>
        </div>
    </article>
    )
}