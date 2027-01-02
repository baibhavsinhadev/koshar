import CurrencySelector from "./currency-selector";
import AccountLink from "./account-link";
import BagLink from "./bag-link";

interface HeaderActionsProps {
  isTransparent?: boolean;
  bagCount?: number;
}

function HeaderActions({
  isTransparent = false,
  bagCount = 0,
}: HeaderActionsProps) {
  return (
    <div className="flex min-w-0 items-center justify-end gap-5">
      <CurrencySelector
        isTransparent={isTransparent}
        className="hidden xl:inline-flex"
      />

      <AccountLink
        isTransparent={isTransparent}
        className="hidden xl:inline-flex"
      />

      <BagLink count={bagCount} isTransparent={isTransparent} />
    </div>
  );
}

export default HeaderActions;
