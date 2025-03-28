// Define a list of colors
export const COLORS = [
    "#33FF57",  // Color 1 (for Income)
    "#FF5733",  // Color 2 (for Expenses)
    "#3399FF",  // Color 3 (for Savings)
    "#FFD700",  // Color 4 (for Debts)
    "#8A2BE2",  // Color 5 (for Investments)
  ];
  
  // Function to get a category color based on index
  export const getCategoryColor = (categoryIndex: number) => {
    return COLORS[categoryIndex % COLORS.length];  // Cycles through the color array
  };
  
  // Function to generate a category color dynamically based on name
  export const generateCategoryColor = (categoryName: string) => {
    let hash = 0;
    for (let i = 0; i < categoryName.length; i++) {
      hash = categoryName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const color = `#${((hash >> 8) & 0x00FFFFFF).toString(16).padStart(6, '0')}`;
    return color;
  };
  