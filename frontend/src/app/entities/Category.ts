export interface CategoryExtended extends Category {
    transactionCount: number
}

export interface Category {
    id: number,
    categoryName: string,
    categoryDescription: string,
    categoryIcon: CategoryIcon,
}
export interface CategoryIcon {
    id: number,
    iconName: string,
    matIconName: string,
    categoryImage: string,
}