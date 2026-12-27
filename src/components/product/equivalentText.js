// Kartlarda ürün adı yerine muadil bilgisi gösterilir: "Tom Ford Bitter Peach esintileri taşır"
export const EQUIVALENT_SUFFIX = "muadil esans";
export const equivalentText = ({ equivalent }) => `${equivalent.brand} ${equivalent.name} ${EQUIVALENT_SUFFIX}`;
