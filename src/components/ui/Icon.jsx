import {
  Sprout, Trees, Flower2, Leaf, Gift, GraduationCap, CalendarCheck, Droplets,
  Palette, ShieldCheck, Phone, Mail, MapPin, Star, ChevronDown, X, Menu, Sun, Moon,
  ArrowRight, ArrowUpRight, MessageCircle, Search, Check, Instagram, Send, ArrowUp,
  Languages, Plus, Minus,
} from 'lucide-react'

const MAP = {
  Sprout, Trees, Flower2, Leaf, Gift, GraduationCap, CalendarCheck, Droplets,
  Palette, ShieldCheck, Phone, Mail, MapPin, Star, ChevronDown, X, Menu, Sun, Moon,
  ArrowRight, ArrowUpRight, MessageCircle, Search, Check, Instagram, Send, ArrowUp,
  Languages, Plus, Minus,
}

export default function Icon({ name, size = 22, ...rest }) {
  const C = MAP[name] || Leaf
  return <C size={size} aria-hidden="true" {...rest} />
}
