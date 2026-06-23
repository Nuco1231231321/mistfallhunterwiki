import {ButtonLink} from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="site-shell py-16">
      <h1 className="text-[34px] font-bold">Page not found</h1>
      <p className="mt-4 max-w-xl text-graphite">
        This Mistfall Hunter guide page does not exist yet or has not been verified for publication.
      </p>
      <div className="mt-6">
        <ButtonLink href="/">Return Home</ButtonLink>
      </div>
    </section>
  );
}
