import Image from 'next/image';
import { projects, type ProjectId } from '@/app/data/evidence';

export default function ProjectArt({ id }: { id: ProjectId }) {
  return (
    <span aria-hidden="true" className="project-art">
      <Image src={'/art/' + projects[id].art + '.svg'} width={96} height={88} alt="" unoptimized />
    </span>
  );
}
