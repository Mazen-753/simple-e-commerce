const SectionTitle = ({title, mb,justify}) => {
    const margin = mb || 'mb-0';
    return (
        <div className={`lg:container flex items-center ${justify}`}>
            <h3 className={`font-inter font-semibold capitalize text-3xl text-[#272343] ${margin}`}>{title}</h3>
        </div>
    )
}

export default SectionTitle;