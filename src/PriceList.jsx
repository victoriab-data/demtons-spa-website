export const priceGroups = [
  ['Facials', [['Basic', '₦20,000'], ['Dermaplaning', '₦30,000'], ['Anti-aging', '₦30,000'],
    ['Rejuvenating', '₦35,000'], ['Glow', '₦35,000'], ['Acne treatment', 'From ₦35,000']]],
  ['Chemical Peel', [['Knuckle peel (hands)', '₦30,000'], ['Knuckle peel (legs)', '₦30,000'],
    ['Acne peel', '₦100,000'], ['Glow peel', '₦150,000'], ['Hyperpigmentation peel', '₦170,000']]],
  ['Massage', [['Relaxation', '₦30,000'], ['Swedish', '₦35,000'], ['Aromatherapy', '₦40,000'],
    ['Deep tissue', '₦40,000'], ['Hot stone', '₦45,000']]],
  ['Body Wash', [['Scrub', '₦30,000'], ['Wash', '₦35,000'], ['Polish', '₦40,000'],
    ['Moroccan bath', '₦50,000']]],
  ['Manicure & Pedicure', [['Manicure', '₦5,000'], ['Standard pedicure', '₦15,000'],
    ['Jelly pedicure', '₦20,000'], ['Gel pedicure', '₦25,000']]],
  ['Teeth Care', [['Whitening', '₦35,000'], ['Scaling and polish', '₦45,000']]],
  ['Waxing', [['Jaw', '₦10,000'], ['Underarm', '₦15,000'], ['Face', '₦20,000'], ['Chest', '₦40,000'],
    ['Full legs (both)', '₦40,000'], ['Vajacial', '₦25,000'], ['Brazilian', '₦40,000'],
    ['Brazilian with vajacial', '₦65,000'], ['Full body with Brazilian', '₦65,000'],
    ['Full body without Brazilian', '₦50,000']]],
  ['Body Sculpting', [['Arm', '₦25,000'], ['Back fold', '₦35,000'], ['Waist', '₦40,000'],
    ['Tummy', '₦55,000']]],
  ['Lash Extensions', [['Classic', '₦10,000'], ['Hybrid', '₦13,000'], ['Volume', '₦17,000'],
    ['Mega volume', '₦20,000'], ['Cat eye (extra)', '+₦3,000'], ['Coloured (extra)', '+₦3,000']]],
  ['Body Enhancement', [['Breast enlargement / firming', '₦15,000'], ['Hip', '₦20,000'],
    ['Butt', '₦25,000']]],
  ['Stretch Mark Removal', [['Both arms', 'From ₦25,000'], ['Both thighs', '₦30,000'],
    ['Waist', 'From ₦25,000']]],
]

function PriceList() {
  return (
    <div className="price-list">
      <h3>Full Price List</h3>
      {priceGroups.map(([group, items]) => (
        <details key={group}>
          <summary>{group}</summary>
          <ul>
            {items.map(([name, price]) => (
              <li key={name}>
                <span>{name}</span>
                <span>{price}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  )
}

export default PriceList