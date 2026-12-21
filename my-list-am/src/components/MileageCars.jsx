import React from "react";

export default function MileageCars() {
  return (
    <section className="w-full bg-white py-5">
      <div className="max-w-[1280px] mx-auto px-4">
        
        {/* Վերնագիր */}
        <h2 className="text-[20px] font-bold text-[#111827] mb-4">
          Վազքով մեքենաներ &gt;
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          
          {/* ՔԱՐՏ 1 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/733/105044733.webp"
              alt="BMW 3 Series"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$29,500</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                BMW 3 Series, 2.0 լ, 2021 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2021 թ., 59,000 կմ, Բենզին, M Sport
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Արաբկիր</div>
            </div>
          </div>

          {/* ՔԱՐՏ 2 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/328/105163328.webp"
              alt="Jeep Gladiator"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$75,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Jeep Gladiator փիքափ, 3.6 լ, լիաքարշ, 2022 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2022 թ., 22,400 մղոն, Բենզին, Mojave
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Նոր Նորք</div>
            </div>
          </div>

          {/* ՔԱՐՏ 3 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/400/102993400.webp"
              alt="Jiyue 01"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$26,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Jiyue 01, էլեկտրական, 2024 թ., կապույտ
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2024 թ., 40 կմ, էլեկտրական
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Էրեբունի</div>
            </div>
          </div>

          {/* ՔԱՐՏ 4 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/963/104420963.webp"
              alt="Mercedes-Benz E-Class"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$7,800</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
               Chrysler 200, 2.4 լ, 2014 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
               2014 թ., 135,000 մղոն, Բենզին, S
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Արաբկիր</div>
            </div>
          </div>

          {/* ՔԱՐՏ 5 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/120/105103120.webp"
              alt="Toyota Camry"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$11,500</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
              Hyundai Sonata, 2.4 լ, 2018 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2018 թ., 52,000 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Շենգավիթ</div>
            </div>
          </div>

          {/* ՔԱՐՏ 6 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/184/104275184.webp"
              alt="Land Rover Range Rover"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$73,500</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
            Mercedes-Benz S-Class, 4.0 լ, լիաքարշ, 2021 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
             2021 թ., 75,300 կմ, Բենզին, S 580 4MATIC AMG Line
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 7 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/456/104232456.webp"
              alt="BMW X6 M"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$62,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
              BMW X6, 4.4 լ, լիաքարշ, 2021 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2021 թ., 57,000 կմ, Բենզին, xDriveM50i
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 8 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/463/103729463.webp"
              alt="Mercedes-Benz GLE"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$17,400</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
             Kia K5, 1.6 լ, 2021 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
               2021 թ., 39,500 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 9 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/948/104548948.webp"
              alt="Hyundai Elantra"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$85,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
               Porsche Macan, էլեկտրական, լիաքարշ,
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
              2024 թ., 5000 կմ, էլեկտրական
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 10 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/344/95453344.webp"
              alt="Kia Forte"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$26,500</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
            BMW 7 Series, 4.4 լ, 2018 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
             2018 թ., 120,000 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 11 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/472/95653472.webp"
              alt="Audi Q7"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$65,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
            Jeep Grand Cherokee, 2.0 լ, հիբրիդ, լիաքարշ, 2023 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
             2023 թ., 48,000 կմ, Հիբրիդ
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Հրազդան</div>
            </div>
          </div>

          {/* ՔԱՐՏ 12 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/608/105099608.webp"
              alt="Nissan Rogue"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$16,500</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Nissan Rogue, 2.5 լ, 2020 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2020 թ., 71,000 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Դավթաշեն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 13 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/521/104924521.webp"
              alt="Lexus RX 350"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$16.000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
             Hyundai Kona, 1.6 լ, 2022 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
               2022 թ., 45,000 մղոն, Բենզին, N Line
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Ավան</div>
            </div>
          </div>

          {/* ՔԱՐՏ 14 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/077/104354077.webp"
              alt="Volkswagen Tiguan"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$29,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
            Land Rover Range Rover Velar, 2.0 լ, լիաքարշ, 2020 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2020 թ., 85,000 մղոն, Բենզին, P250 R-Dynamic S
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Էրեբունի</div>
            </div>
          </div>

          {/* ՔԱՐՏ 15 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/519/103493519.webp"
              alt="Porsche Cayenne"
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$63,400</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                LiXiang L7, էլեկտրական, լիաքարշ, 2026 թ., մոխրագույն
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2026 թ., 10 կմ, էլեկտրական
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 16 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/621/103521621.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$63,400</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
              LiXiang L7, 1.5 լ, հիբրիդ, լիաքարշ, 2026 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
               2026 թ., 10 կմ, Հիբրիդ
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 17 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/195/103783195.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$63,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
             BMW X5, 3.0 լ, լիաքարշ, 2024 թ., սպիտակ
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
               2024 թ., 16,000 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Գյումրի</div>
            </div>
          </div>

          {/* ՔԱՐՏ 18 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/r/647/103573647.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">26,900,000֏
</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Great Wall / GWM Tank 400, 2.0 լ, հիբրիդ, լիաքարշ, 2026 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2026 թ., Հիբրիդ
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Արաբկիր</div>
            </div>
          </div>

          {/* ՔԱՐՏ 19 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/g/933/104764933.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$19,500</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
               Changan Qiyuan/Nevo Q05, էլեկտրական, 2026 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2026 թ., 25 կմ, էլեկտրական
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Աջափնյակ</div>
            </div>
          </div>

          {/* ՔԱՐՏ 20 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/g/409/105053409.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$25,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Volkswagen ID.6, էլեկտրական, 2022 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
             2022 թ., 34,000 կմ, էլեկտրական
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Էրեբունի</div>
            </div>
          </div>

          {/* ՔԱՐՏ 21 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/g/981/103782981.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$55,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Mercedes-Benz GLS-Class, 3.0 լ, լիաքարշ, 2022 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2022 թ., 49,000 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Գյումրի</div>
            </div>
          </div>

          {/* ՔԱՐՏ 22 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/g/099/104344099.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$279,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Mercedes-Benz G-Class, 4.0 լ, լիաքարշ, 2025 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2025 թ., 20,000 կմ, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Աբովյան</div>
            </div>
          </div>

          {/* ՔԱՐՏ 23 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/g/626/102496626.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$67,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Mercedes-Benz Maybach GLS, 3.0 լ, լիաքարշ, 2020 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2020 թ., 60,000 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

          {/* ՔԱՐՏ 24 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/g/469/102454469.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">€60,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Mercedes-Benz GLE AMG, 3.0 լ, լիաքարշ, 2024 թ., սև
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2024 թ., 10,000 կմ, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Գերմանիա</div>
            </div>
          </div>

          {/* ՔԱՐՏ 25 */}
          <div className="flex flex-col">
            <img
              src="https://img.list.am/g/412/104174412.webp"
              alt=""
              className="w-full aspect-[4/3] object-cover rounded-[14px] bg-gray-100"
            />
            <div className="mt-2">
              <div className="text-[16px] font-bold text-[#111827]">$120,000</div>
              <div className="text-[13px] text-[#1f2937] leading-snug">
                Mercedes-Benz Maybach GLS, 4.0 լ, լիաքարշ, 2021 թ.
              </div>
              <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                2021 թ., 68,200 մղոն, Բենզին
              </div>
              <div className="text-[11.5px] text-[#6b7280]">Կենտրոն</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
