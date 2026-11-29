import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { retailTotalCents, retailCartQuote, money, isRetailJewelry, SINGLE_PIECE_CENTS } from "@/lib/retailOffer";
import { StackMeter } from "@/components/retail/StackMeter";



export const CartDrawer = () => {
  const { drawerOpen: isOpen, setDrawerOpen: setIsOpen, items, isLoading, isSyncing, updateQuantity, removeItem, getCheckoutUrl, syncCart, checkoutSubtotalCents, checkoutCurrency } = useCartStore();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const eligibleItems=items.filter(item=>isRetailJewelry(item.product));
  const eligibleQuantity=eligibleItems.reduce((n,item)=>n+item.quantity,0);
  const otherCents=items.filter(item=>!isRetailJewelry(item.product)).reduce((n,item)=>n+Math.round(Number(item.price.amount)*100)*item.quantity,0);
  const offerTotalCents=retailTotalCents(eligibleQuantity)+otherCents;
  const eligibleUnitCents=eligibleQuantity?Math.round(retailTotalCents(eligibleQuantity)/eligibleQuantity):0;
  const savingsCents=eligibleQuantity*SINGLE_PIECE_CENTS-retailTotalCents(eligibleQuantity);
  const priceConfirmed=checkoutCurrency==='USD' && checkoutSubtotalCents===offerTotalCents;
  useEffect(() => { if (isOpen) syncCart(); }, [isOpen, syncCart]);

  const handleCheckout = async () => {
    await syncCart();
    const state=useCartStore.getState();
    if(state.checkoutCurrency!=='USD'||state.checkoutSubtotalCents!==retailCartQuote(state.items)){
      toast.error('We could not confirm this offer in checkout. Please contact GEA before paying.'); return;
    }
    const checkoutUrl=getCheckoutUrl();
    if(checkoutUrl){ window.location.assign(checkoutUrl); }
  };


  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button className="relative p-2 border border-border hover:bg-accent transition-colors rounded-none">
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-none p-0 flex items-center justify-center text-xs bg-foreground text-background">
              {totalItems}
            </Badge>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full rounded-none border-l border-border">
        <SheetHeader className="flex-shrink-0 text-left">
          <SheetTitle className="text-2xl tracking-wide">Your Bag</SheetTitle>
          <SheetDescription className="font-sans text-sm tracking-wider uppercase text-muted-foreground">
            {totalItems === 0 ? "No items yet" : `${totalItems} item${totalItems !== 1 ? 's' : ''}`}
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col flex-1 pt-8 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-3">
                <ShoppingCart className="h-10 w-10 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground tracking-wider uppercase">Your bag is empty</p>
                <p className="mx-auto max-w-[260px] text-xs text-muted-foreground">Mix any 5 pieces for $15.99 each, or 10 for $119.95.</p>
                <Link to="/browse?mode=gift" onClick={()=>setIsOpen(false)} className="cta-underline inline-block">Find her style</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 min-h-0">
                <div className="divide-y divide-border">
                  {items.map((item) => (
                    <div key={item.cartKey} className="flex gap-4 py-6">
                      <div className="w-20 h-20 bg-card border border-border overflow-hidden flex-shrink-0">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img src={item.product.node.images.edges[0].node.url} alt={item.product.node.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-medium leading-tight">{item.product.node.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1 tracking-wider uppercase">{item.selectedOptions.map(o => o.value).join(' · ')}</p>
                        {isRetailJewelry(item.product) ? (
                          <p className="text-sm font-medium mt-2">
                            {eligibleQuantity>=5 && <span className="mr-2 text-xs font-normal text-muted-foreground line-through">{money(SINGLE_PIECE_CENTS)}</span>}
                            {eligibleQuantity>=10?'about ':''}{money(eligibleUnitCents)}<span className="ml-1 text-[10px] font-normal text-muted-foreground">each</span>
                          </p>
                        ) : (
                          <p className="text-sm font-medium mt-2">{`${item.price.currencyCode} ${Number(item.price.amount).toFixed(2)}`}<span className="block text-[10px] font-normal text-muted-foreground">Not part of the stack offer</span></p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-3 flex-shrink-0">
                        <button disabled={isLoading || isSyncing} className="p-1 hover:bg-accent transition-colors disabled:opacity-40" onClick={() => removeItem(item.cartKey)}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <div className="flex items-center border border-border">
                          <button disabled={isLoading || isSyncing} className="p-1.5 hover:bg-accent transition-colors disabled:opacity-40" onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}>
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs">{item.quantity}</span>
                          <button disabled={isLoading || isSyncing} className="p-1.5 hover:bg-accent transition-colors disabled:opacity-40" onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}>
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0 space-y-5 pt-6 border-t border-border">
                {eligibleQuantity>0 && <StackMeter quantity={eligibleQuantity} showSavings={false} />}
                <div className="space-y-1.5">
                  {savingsCents>0 && (
                    <div className="flex justify-between items-center text-xs" style={{ color: "var(--poppy-deep)" }}>
                      <span className="tracking-wider uppercase">Stack savings</span>
                      <span>−{money(savingsCents)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-xs tracking-wider uppercase text-muted-foreground">Subtotal</span>
                    <span className="font-serif text-lg">{money(offerTotalCents)}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <Button onClick={handleCheckout} className="w-full rounded-none h-12 text-xs tracking-[0.2em] uppercase font-sans" size="lg" disabled={items.length === 0 || isLoading || isSyncing}>
                    {isLoading || isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : `Checkout · ${money(offerTotalCents)}`}
                  </Button>
                  <div className="space-y-2 text-center text-[11px] font-sans text-muted-foreground">
                    <p>Each piece in a soft velvet pouch. Your order arrives in one signature GEA bag.</p>
                    {!priceConfirmed && <p role="status">Your offer will be confirmed before payment.</p>}
                    <Link to="/browse?mode=stack" onClick={()=>setIsOpen(false)} className="underline underline-offset-4">Keep building your stack</Link>
                  </div>
                </div>
                <p className="text-center font-sans text-[12px] text-muted-foreground">
                  By proceeding, you agree to our{" "}
                  <Link
                    to="/terms"
                    className="underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
