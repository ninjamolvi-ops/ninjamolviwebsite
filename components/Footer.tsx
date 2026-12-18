import { Brand, Ph } from "./ui";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Brand style={{ marginBottom: 18 }} />
            <p style={{ maxWidth: 320 }}>Documenting and investing in Pakistan&apos;s gold mining industry. Real places, real people, real numbers.</p>
          </div>
          <div><h5>Investors</h5><a href="#thesis">Thesis</a><a href="#structure">Structure</a><a href="#governance">Governance</a><a href="#contact">Request deck</a></div>
          <div><h5>Media</h5>
            <a href="https://www.youtube.com/@ninjamolvi" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="https://www.tiktok.com/@ninja.molvi" target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href="https://www.instagram.com/ninjamolvi" target="_blank" rel="noopener noreferrer">Instagram</a></div>
          <div><h5>Legal</h5><a href="#">Privacy policy</a><a href="#">Terms of use</a><a href="#">Risk disclosure</a></div>
        </div>
        <div className="legal">
          © {new Date().getFullYear()} <Ph>[Registered company name]</Ph>. All rights reserved.<br />
          This website is for information only. It is not an offer to sell, or a solicitation of an offer to buy, any security or investment product. Any participation is made only through a signed partnership agreement, after due diligence, and in line with applicable laws of Pakistan and the investor&apos;s jurisdiction. Mining investments are speculative and illiquid, and capital is at risk. Nothing on this site is financial, legal or Shariah advice. Seek independent professional advice before investing.
        </div>
      </div>
    </footer>
  );
}
