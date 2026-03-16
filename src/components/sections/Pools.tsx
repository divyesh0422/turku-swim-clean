import { motion } from "framer-motion";
import { MapPin, Waves } from "lucide-react";
import { pools } from "../../data/pools";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function Pools() {
  return (
    <section id="pools" className="pb-16">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-playfair text-4xl font-extrabold text-sky-500 mb-3">
            Our Bathrooms
          </h2>
          <p className="font-dm-sans text-slate-500 text-[15px]">
            We offer our swimming courses in the following pools
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {pools.map((pool, i) => (
            <Card key={pool.id} delay={i * 0.08} className="flex items-center gap-4 p-4 cursor-pointer group">
              <div className="w-[100px] h-[82px] rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={pool.image}
                  alt={pool.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-dm-sans font-bold text-[15px] text-slate-800 mb-2 truncate">
                  {pool.name}
                </p>
                <p className="flex items-center gap-1.5 text-[13px] text-slate-400 font-dm-sans mb-1">
                  <MapPin size={12} className="text-sky-400 flex-shrink-0" />
                  {pool.address}
                </p>
                <p className="flex items-center gap-1.5 text-[13px] text-slate-400 font-dm-sans">
                  <Waves size={12} className="text-sky-400 flex-shrink-0" />
                  {pool.type}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="primary" size="md" className="rounded-full px-10">
            View all Bathrooms
          </Button>
        </div>
      </Container>
    </section>
  );
}
