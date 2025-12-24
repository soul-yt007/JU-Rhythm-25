export const structure = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("festInfo").title("Fest Info"),
      S.documentTypeListItem("star").title("Stars"),
      S.documentTypeListItem("vertical").title("Verticals"),
      S.documentTypeListItem("staff").title("Staff"),
      S.documentTypeListItem("sponsor").title("Sponsors"),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          !["festInfo", "star", "vertical", "staff", "sponsor"].includes(item.getId())
      ),
    ]);
