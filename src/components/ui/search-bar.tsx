import { Search } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group';

export function SearchBar() {
  return (
    <InputGroup className="w-full">
      <InputGroupInput placeholder="搜索内容..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}
